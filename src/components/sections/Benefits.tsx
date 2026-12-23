import Kbd from "@/components/ui/Kbd";
import LinkButtonHint from "@/components/ui/LinkButtonHint";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import BenefitRow from "./benefits/BenefitRow";
import ConstellationScene from "./benefits/ConstellationScene";
import DevicesScene from "./benefits/DevicesScene";
import EditorScene from "./benefits/EditorScene";
import VaultVignette from "./benefits/VaultVignette";

/**
 * Benefits (S6 item 3): the core of the argument. Four rows in a two column
 * zig zag, each a composed scene with real product imagery (or, for privacy,
 * a designed vignette), then a quiet closing row of what else is included.
 * Copy is S6; `/` renders as a key hint and linking shows the app's link
 * button, which is how the app links pages now (L22).
 */

const ALSO_INCLUDED = [
  "Modo enfoque con Pomodoro",
  "Widget Continuar escribiendo",
  "Etiquetas",
  "Logros",
] as const;

export default function Benefits() {
  return (
    <Section id="funciones" labelledBy="funciones-titulo">
      <SectionHeader
        titleId="funciones-titulo"
        eyebrow="Funciones"
        title="Hecho para escribir, enlazar y volver"
      />

      <div className="mt-12 flex flex-col gap-20 md:mt-20 lg:gap-24">
        <BenefitRow
          title="Escribe sin distracciones"
          scene={<EditorScene />}
        >
          Un editor por bloques con títulos, listas, citas, casillas, código e
          imágenes. Escribe <Kbd>/</Kbd> para insertar un bloque sin soltar el
          teclado.
        </BenefitRow>

        <BenefitRow
          flip
          title="Cada página se vuelve una estrella"
          scene={<ConstellationScene />}
        >
          Enlaza páginas con el botón <LinkButtonHint /> y míralas formar
          constelaciones. Cada cuaderno brilla con sus páginas alrededor.
        </BenefitRow>

        <BenefitRow
          title="Solo para ti"
          scene={<VaultVignette />}
        >
          Guarda en la bóveda las páginas que no quieres a la vista y ábrelas con
          tu huella o el bloqueo de tu dispositivo. También puedes bloquear la
          app completa. No hay feed público.
        </BenefitRow>

        <BenefitRow
          flip
          title="Del teléfono a tu tablet"
          scene={<DevicesScene />}
        >
          Inicia sesión y tu cuaderno te sigue. Empieza una idea en el teléfono
          y termínala en la tablet, con un indicador que te dice cuándo quedó
          guardada.
        </BenefitRow>
      </div>

      {/* Closing row: names only, as plain text on the same column lines as
          the rows above. No chips and no icons: four names need neither. */}
      <Reveal className="mt-16 grid gap-4 lg:mt-24 lg:grid-cols-12 lg:items-baseline lg:gap-x-12 xl:gap-x-16">
        <h3 className="text-base font-semibold text-fg lg:col-span-4 lg:text-xl lg:tracking-tight">
          También incluye
        </h3>
        <ul className="flex flex-col gap-2 text-lg text-fg-secondary sm:flex-row sm:flex-wrap sm:gap-x-8 lg:col-span-8">
          {ALSO_INCLUDED.map((label) => (
            <li key={label}>{label}</li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
