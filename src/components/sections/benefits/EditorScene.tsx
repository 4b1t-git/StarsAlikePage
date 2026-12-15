import Image from "next/image";
import type { CSSProperties } from "react";
import { asset } from "@/lib/assets";
import Reveal from "@/components/ui/Reveal";
import { TabletFrame } from "@/components/ui/DeviceFrame";
import Keycap from "./Keycap";

/*
 * Editor scene (Benefits row 1). The real editor capture in a tablet, with two
 * layers in front of it: the capture's own block toolbar lifts off the screen
 * as the scene reveals (same pixels, cropped from the same file, so the browser
 * reuses the cached image), and a `/` key cap names the shortcut in the copy.
 *
 * Toolbar crop, in capture pixels (1920 x 1088): the pill spans x 589..1815
 * and y 981..1048. Its centre sits at 62.6% of the screen width and 90.2% of
 * the frame height, which holds at every frame size because the bezel is a
 * small, proportional share of the frame.
 */

const EDITOR_SRC = asset("/mockups/tablet-editor-real-display.webp");

const CAPTURE = { width: 1920, height: 1088 };
const TOOLBAR = { x: 589, y: 981, width: 1226, height: 67 };

const toolbarStyle: CSSProperties = {
  aspectRatio: `${TOOLBAR.width} / ${TOOLBAR.height}`,
  backgroundImage: `url("${EDITOR_SRC}")`,
  backgroundSize: `${(CAPTURE.width / TOOLBAR.width) * 100}% auto`,
  backgroundPosition: `${(TOOLBAR.x / (CAPTURE.width - TOOLBAR.width)) * 100}% ${
    (TOOLBAR.y / (CAPTURE.height - TOOLBAR.height)) * 100
  }%`,
  backgroundRepeat: "no-repeat",
};

export default function EditorScene() {
  return (
    <div className="relative">
      <TabletFrame aspect="1920 / 1088" className="w-full">
        <Image
          src={EDITOR_SRC}
          alt="El editor de Stars Alike en una tablet: una página nueva sobre papel, la barra de bloques abajo y el panel de la página a un lado."
          width={CAPTURE.width}
          height={CAPTURE.height}
          sizes="(min-width: 1280px) 790px, (min-width: 1024px) 62vw, 92vw"
          className="block h-auto w-full"
        />
      </TabletFrame>

      {/* The capture's toolbar, 12% larger, lifted in front of the screen. */}
      <div
        aria-hidden="true"
        data-lift=""
        className="absolute top-[90.2%] left-[27.6%] w-[69%] -translate-y-1/2 rounded-full ring-1 ring-white/10"
        style={toolbarStyle}
      />

      {/* Bottom left, over the empty end of the navigation rail and on the
          toolbar's line, so it reads as the key for the toolbar's own `/`. */}
      <Reveal
        delay={360}
        className="absolute -bottom-6 left-4 md:-bottom-8 md:left-8"
      >
        <Keycap>/</Keycap>
      </Reveal>
    </div>
  );
}
