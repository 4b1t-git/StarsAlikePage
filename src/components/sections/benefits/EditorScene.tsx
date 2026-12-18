import { PhoneFrame, SystemBars, TabletFrame } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import NavRail from "@/components/NavRail";
import { EditorSheet, EditorTablet } from "@/components/EditorMockup";
import LiveSlashBlock from "@/components/mockups/LiveSlashBlock";
import Keycap from "./Keycap";

/*
 * Editor scene (Benefits row 1, "Escribe sin distracciones"). The editor in
 * use, coded (EditorMockup) and playing on a loop while it is on screen
 * (LiveSlashBlock): under the text of `Lo que aprendí caminando`, a `/` opens
 * the command menu, `h2` picks a heading and the heading is typed.
 *
 * Each viewport gets a whole device in its own proportions, so it reads as
 * what it is. From `md` a tablet held sideways, 1040 × 650 dp (16:10), with
 * its status bar, the rail, the page's panel and the paper. Below `md` a
 * phone, 411 × 923 dp as in the captures, with the sheet under its status bar.
 *
 * The `/` key cap goes down with the `/` the scene types (data-key-down).
 */

const TABLET_W = 1040;
const TABLET_H = 650;
const PHONE_W = 411;
const PHONE_H = 923;

export default function EditorScene() {
  return (
    <div data-editor-scene="" className="relative">
      <div
        role="img"
        aria-label="El editor de Stars Alike: en la página Lo que aprendí caminando, al escribir / se abre el menú de comandos, se elige Encabezado 2 y se escribe un título nuevo."
      >
        <div className="hidden md:block">
          <TabletFrame aspect={`${TABLET_W} / ${TABLET_H}`} className="w-full">
            <ScaledCanvas width={TABLET_W} height={TABLET_H}>
              <EditorTablet
                page="walking"
                width={TABLET_W}
                height={TABLET_H}
                backlinks={false}
                saved={false}
                block={<LiveSlashBlock rows={4} />}
              />
              <NavRail activeIndex={1} height={TABLET_H} inCanvas />
            </ScaledCanvas>
          </TabletFrame>
        </div>

        <PhoneFrame
          aspect={`${PHONE_W} / ${PHONE_H}`}
          depth="base"
          className="mx-auto w-[82%] max-w-80 md:hidden"
        >
          <ScaledCanvas width={PHONE_W} height={PHONE_H}>
            <div className="absolute inset-0 bg-cosmos-void" />
            <SystemBars device="phone" />
            {/* The sheet starts under the status bar and ends above the
                gesture handle, as in the capture (editor.png). */}
            <div className="absolute inset-x-0 top-[53px] bottom-[26px]">
              <EditorSheet page="walking" block={<LiveSlashBlock />} />
            </div>
          </ScaledCanvas>
        </PhoneFrame>
      </div>

      {/* Level with the block being written: beside the phone, and in front of
          the tablet's bezel from `md`. */}
      <div className="absolute top-[44%] right-0 md:top-[38%] md:-right-6">
        <Keycap pressed>/</Keycap>
      </div>
    </div>
  );
}
