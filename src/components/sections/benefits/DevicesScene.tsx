import type { CSSProperties } from "react";
import Image from "next/image";
import { CloudCheck } from "@phosphor-icons/react/dist/ssr";
import { asset } from "@/lib/assets";
import { PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";
import ScaledCanvas from "@/components/ui/ScaledCanvas";
import NavRail from "@/components/NavRail";
import { EditorTablet } from "@/components/EditorMockup";

/*
 * Devices scene (Benefits row 4, "Del teléfono a tu tablet"). The same page
 * open on both devices: in front, the phone capture of `Lo que aprendí
 * caminando`, whose cloud in the corner is the indicator the copy talks
 * about; behind, the tablet editor with that page, coded (EditorMockup), its
 * cloud already checked.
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

const PHONE_SRC = asset("/mockups/phone-editor.webp");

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
            <EditorTablet page="walking" />
            <NavRail activeIndex={1} height={600} inCanvas />
          </ScaledCanvas>
        </TabletFrame>
      </div>

      <PhoneFrame
        aspect="1080 / 2424"
        depth="front"
        className="absolute right-4 bottom-0 z-10 w-[30%] md:right-auto md:left-0 md:w-[26%]"
      >
        <Image
          src={PHONE_SRC}
          alt="La misma página abierta en un teléfono, con la nube que indica si ya quedó guardada."
          width={720}
          height={1616}
          sizes="(min-width: 1280px) 208px, (min-width: 768px) 26vw, 30vw"
          className="block h-auto w-full"
        />
      </PhoneFrame>

      {/* Lights up after the devices land (data-light rides the row's reveal;
          a Reveal of its own would never fire inside the clipped scene). */}
      <div className="absolute top-[86%] left-[54%] z-20 md:top-[78%] md:left-[27%]">
        <span
          data-light=""
          style={{ "--light-delay": "480ms" } as CSSProperties}
          className="flex size-10 items-center justify-center rounded-full bg-surface-2 ring-1 ring-white/10 shadow-island inset-shadow-glass md:size-14"
        >
          <CloudCheck aria-hidden="true" className="size-5 text-accent md:size-6" />
        </span>
      </div>
    </div>
  );
}
