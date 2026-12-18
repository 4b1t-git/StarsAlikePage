import type { CSSProperties } from "react";
import { PhoneFrame, SystemBars, TabletFrame } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import NavRail from "@/components/NavRail";
import { EditorSheet, EditorTablet, type CloudSlot } from "@/components/EditorMockup";
import { SyncBadge, SyncCloud, SyncLine } from "@/components/mockups/LiveSync";
import { PHONE_H, PHONE_W } from "@/components/mockups/canvas";

/*
 * Devices scene (Benefits row 4, "Del teléfono a tu tablet"). The same page
 * open on both devices, both coded (EditorMockup), and alive: a line is typed
 * on the phone in front and arrives on the tablet behind half a second later;
 * the cloud in each paper's corner and the mark between the devices show it
 * on its way and then saved (mockups/LiveSync).
 *
 * The tablet is a small one, 960 × 600 dp, so its writing stays readable. On
 * phones it is 840 dp wide (the narrowest that keeps the sidebar) and scaled up
 * until only its paper is in view, from the screen's left edge to the right
 * one: the rail and the sidebar stay off screen, so nothing is cut mid word.
 *
 * Geometry (percent of the scene). From `md`, 16:10: tablet 82% wide on the
 * right edge, phone 26% wide on the left over the rail, standing on the
 * bottom edge. Below `md` the scene bleeds to both screen edges and clips
 * there: tablet 170% wide from -67%, which puts the paper's left edge on the
 * screen's; the phone (30%) stands on the right, over the empty half of the
 * reference cards.
 *
 * The saved mark sits where the two devices meet, over no writing.
 */

/** Both papers draw their cloud from the scene's clock. */
const liveCloud: CloudSlot = (cloud) => <SyncCloud {...cloud} />;

export default function DevicesScene() {
  return (
    <div className="relative -mx-4 aspect-[390/500] overflow-hidden md:mx-0 md:aspect-16/10 md:overflow-visible">
      <div
        role="img"
        aria-label="La página Lo que aprendí caminando abierta en una tablet, con el panel de la página, las referencias y la nube con su marca de guardado."
        className="absolute top-0 -left-[67%] w-[170%] md:left-auto md:right-0 md:w-[82%]"
      >
        <TabletFrame
          aspect="var(--tablet-screen)"
          className="w-full [--tablet-screen:840/600] md:[--tablet-screen:960/600]"
        >
          <ScaledCanvas className="[--canvas-height:600] [--canvas-width:840] md:[--canvas-width:960]">
            <EditorTablet page="walking" block={<SyncLine device="tablet" />} cloud={liveCloud} />
            <NavRail activeIndex={1} height={600} inCanvas />
          </ScaledCanvas>
        </TabletFrame>
      </div>

      <PhoneFrame
        aspect={`${PHONE_W} / ${PHONE_H}`}
        depth="front"
        className="absolute right-4 bottom-0 z-10 w-[30%] md:right-auto md:left-0 md:w-[26%]"
      >
        <div
          role="img"
          aria-label="La misma página abierta en un teléfono, donde se escribe una línea nueva que llega a la tablet."
        >
          <ScaledCanvas width={PHONE_W} height={PHONE_H}>
            <div className="absolute inset-0 bg-cosmos-void" />
            <SystemBars device="phone" />
            <div className="absolute inset-x-0 top-[53px] bottom-[26px]">
              <EditorSheet page="walking" block={<SyncLine device="phone" />} cloud={liveCloud} />
            </div>
          </ScaledCanvas>
        </div>
      </PhoneFrame>

      {/* Lights up after the devices land (data-light rides the row's reveal;
          a Reveal of its own would never fire inside the clipped scene). */}
      <div className="absolute top-[86%] left-[54%] z-20 md:top-[78%] md:left-[27%]">
        <span
          data-light=""
          style={{ "--light-delay": "480ms" } as CSSProperties}
          className="flex size-10 items-center justify-center rounded-full bg-surface-2 ring-1 ring-white/10 shadow-island inset-shadow-glass md:size-14"
        >
          <SyncBadge />
        </span>
      </div>
    </div>
  );
}
