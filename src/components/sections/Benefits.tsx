import {
  Devices,
  LockKey,
  PencilSimpleLine,
  Sparkle,
  SquaresFour,
  Tag,
  Timer,
  Trophy,
} from "@phosphor-icons/react/dist/ssr";
import Kbd from "@/components/ui/Kbd";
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
 * Copy is exactly S6; `/` and `[[` render as key hints.
 */

const ALSO_INCLUDED = [
  { label: "Modo enfoque con Pomodoro", Icon: Timer },
  { label: "Widget Continuar escribiendo", Icon: SquaresFour },
  { label: "Etiquetas", Icon: Tag },
  { label: "Logros", Icon: Trophy },
] as const;

export default function Benefits() {
  return (
    <Section id="funciones" labelledBy="funciones-titulo">
      <SectionHeader
        titleId="funciones-titulo"
        eyebrow="Funciones"
        title="Hecho para escribir, enlazar y volver"
      />

      <div className="mt-16 flex flex-col gap-24 md:mt-20">
        <BenefitRow
          icon={<PencilSimpleLine aria-hidden="true" className="size-5" />}
          title="Escribe sin distracciones"
          scene={<EditorScene />}
        >
          Un editor por bloques con títulos, listas, citas, casillas, código e
          imágenes. Escribe <Kbd>/</Kbd> para insertar un bloque sin soltar el
          teclado.
        </BenefitRow>

        <BenefitRow
          flip
          icon={<Sparkle aria-hidden="true" className="size-5" />}
          title="Cada página se vuelve una estrella"
          scene={<ConstellationScene />}
        >
          Enlaza páginas con <Kbd>[[</Kbd> y míralas formar constelaciones. Cada
          cuaderno brilla con sus páginas alrededor.
        </BenefitRow>

        <BenefitRow
          icon={<LockKey aria-hidden="true" className="size-5" />}
          title="Solo para ti"
          scene={<VaultVignette />}
        >
          Guarda en la bóveda las páginas que no quieres a la vista y ábrelas con
          tu huella o el bloqueo de tu dispositivo. También puedes bloquear la
          app completa. No hay feed público.
        </BenefitRow>

        <BenefitRow
          flip
          icon={<Devices aria-hidden="true" className="size-5" />}
          title="Del teléfono a tu tablet"
          scene={<DevicesScene />}
        >
          Inicia sesión y tu cuaderno te sigue. Empieza una idea en el teléfono
          y termínala en la tablet, con un indicador que te dice cuándo quedó
          guardada.
        </BenefitRow>
      </div>

      {/* Closing row: a hairline spec grid. The 1px gaps over a line colored
          backdrop draw the dividers; the ring closes the outer edge. */}
      <Reveal className="mt-24">
        <h3 className="text-xl font-semibold tracking-tight text-fg">También incluye</h3>
        <ul className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-line ring-1 ring-line md:grid-cols-4">
          {ALSO_INCLUDED.map(({ label, Icon }) => (
            <li key={label} className="flex flex-col gap-6 bg-canvas p-6 md:p-8">
              <Icon aria-hidden="true" className="size-5 text-fg-secondary" />
              <span className="text-base font-medium text-fg">{label}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
