import { PhoneFrame } from "@/components/ui/DeviceFrame";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import TextLink from "@/components/ui/TextLink";
import SettingsScreen from "./trust/SettingsScreen";

/**
 * Trust (S6 item 7). Four statements around their own proof: the app's
 * Ajustes screen, where the visitor can see the real switch and the real
 * delete buttons the copy talks about. The phone rises from a horizon line
 * that closes the section.
 *
 * The statements carry different weight on purpose. The first one, what the
 * app is, stands under the heading in larger type; the other three stack on
 * the far side, starting on the heading's own line.
 * Below `xl` the text runs in one column, beside the phone from `md`; on a
 * phone the render comes last, after everything it illustrates.
 */
export default function Trust() {
  return (
    <Section id="confianza" labelledBy="confianza-titulo" className="overflow-x-clip">
      <div className="md:grid md:grid-cols-[minmax(0,1fr)_22rem] md:gap-x-12 xl:grid-cols-[minmax(0,1fr)_26rem_minmax(0,1fr)] xl:grid-rows-[auto_1fr] xl:gap-x-16">
        <SectionHeader
          titleId="confianza-titulo"
          eyebrow="Privacidad"
          title="Tus notas son tuyas"
          className="md:col-span-2 md:row-start-1 xl:col-span-1"
        />

        <Reveal className="mt-10 md:col-start-1 md:row-start-2 xl:self-start">
          <h3 className="text-2xl font-semibold tracking-tight text-fg">Sin feed ni algoritmo</h3>
          <p className="mt-3 max-w-prose text-lg text-fg-secondary">
            Stars Alike es un cuaderno personal. Nada de lo que escribes se publica.
          </p>
        </Reveal>

        <ul className="mt-10 space-y-10 md:col-start-1 md:row-start-3 md:pb-16 xl:col-start-3 xl:row-span-2 xl:row-start-1 xl:mt-0 xl:self-start xl:pt-9">
          <Reveal as="li">
            <h3 className="text-lg font-semibold text-fg">Bóveda con huella</h3>
            <p className="mt-2 max-w-prose text-base text-fg-secondary">
              Las páginas en bóveda aparecen veladas y se abren con tu huella o el bloqueo del
              dispositivo.
            </p>
          </Reveal>
          <Reveal as="li" delay={80}>
            <h3 className="text-lg font-semibold text-fg">Cifrado en tránsito y en reposo</h3>
            <p className="mt-2 max-w-prose text-base text-fg-secondary">
              Tu contenido viaja y se guarda cifrado en servidores de Google. No lo vendemos ni lo
              usamos para publicidad.
            </p>
            <p className="mt-3 text-base">
              <TextLink href="/privacidad">Política de privacidad</TextLink>
            </p>
          </Reveal>
          <Reveal as="li" delay={160}>
            <h3 className="text-lg font-semibold text-fg">Tú decides</h3>
            <p className="mt-2 max-w-prose text-base text-fg-secondary">
              Desde Ajustes puedes dejar de compartir datos de uso, borrar toda tu actividad o
              eliminar tu cuenta.
            </p>
          </Reveal>
        </ul>

        {/* Only the bottom edge clips: the phone's shadow and keys stay whole. */}
        <div
          role="img"
          aria-label="Ajustes de Stars Alike en un teléfono: compartir datos de uso está desactivado y la zona peligrosa muestra borrar los datos de este teléfono, borrar toda mi actividad y eliminar cuenta."
          className="relative mx-auto mt-16 aspect-[26/43] w-full max-w-80 [clip-path:inset(-6rem_-6rem_0_-6rem)] md:col-start-2 md:row-span-2 md:row-start-2 md:mt-10 md:max-w-none md:self-end xl:row-start-1 xl:mt-0"
        >
          <Reveal className="absolute inset-x-0 top-0">
            <PhoneFrame aspect="411 / 923">
              <SettingsScreen />
            </PhoneFrame>
          </Reveal>
        </div>
      </div>

      <Reveal>
        <div data-horizon="" aria-hidden="true" className="h-px w-full bg-line-strong" />
      </Reveal>
    </Section>
  );
}
