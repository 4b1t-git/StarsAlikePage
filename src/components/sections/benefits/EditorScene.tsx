import { TabletFrame } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import { EditorSheet } from "@/components/EditorMockup";
import Keycap from "./Keycap";

/*
 * Editor scene (Benefits row 1, "Escribe sin distracciones"). A close up of
 * the editor, coded (EditorMockup): the page `Lo que aprendí caminando` on its
 * paper, with its tags, its link in turquoise, the floating format bar and the
 * `/` menu open under a new block. It is the layout the app draws on a phone
 * and on a tablet held upright, at about one CSS pixel per dp, so the writing
 * reads at the size it has in the hand.
 *
 * On phones the screen is 404dp wide, as in the app. From `md` it widens to
 * 740dp and the page is scrolled a little, so the title shares its row with
 * the back arrow, the cloud and ✦, as in the app when you scroll.
 *
 * As it reveals, the key goes down, the `/` replaces the hint and the menu
 * opens: once. Without JavaScript or with reduced motion it rests open.
 */
export default function EditorScene() {
  return (
    <div className="relative [--editor-scroll:0px] md:[--editor-scroll:39px]">
      <div
        role="img"
        aria-label="El editor de Stars Alike: la página Lo que aprendí caminando sobre papel, con sus etiquetas gratitud y viajes, un enlace a otra página, la barra de formato y el menú de comandos abierto tras escribir /."
      >
        <TabletFrame
          aspect="var(--editor-screen)"
          className="w-full [--editor-screen:404/752] md:[--editor-screen:740/664]"
        >
          <ScaledCanvas className="[--canvas-height:752] [--canvas-width:404] md:[--canvas-height:664] md:[--canvas-width:740]">
            <EditorSheet page="walking" slash scrolled="var(--editor-scroll)" />
          </ScaledCanvas>
        </TabletFrame>
      </div>

      {/* Level with the `/` it types, on the paper's empty side; from `md` it
          stands in front of the bezel. It rides the row's reveal, so the press
          and the `/` it types share one clock. */}
      <div className="absolute top-[41%] right-6 md:top-[33%] md:-right-6">
        <Keycap pressed>/</Keycap>
      </div>
    </div>
  );
}
