import Reveal from "@/components/ui/Reveal";
import { TabletFrame } from "@/components/ui/DeviceFrame";
import Keycap from "./Keycap";
import LazyConstellation from "./LazyConstellation";

/*
 * Constellation scene (Benefits row 2). The app's "Tu constelación" screen
 * (GraphViewScreen.kt: eyebrow, title, cozy line, stats, search, four tools
 * and the legend) as a coded render in a tablet, loaded near the viewport.
 * Two `[` key caps name the link shortcut from the copy.
 */
export default function ConstellationScene() {
  return (
    <div className="relative">
      <div
        role="img"
        aria-label="Tu constelación en Stars Alike: cuadernos y páginas como estrellas, unidas por los enlaces entre ellas."
      >
        <TabletFrame aspect="1280 / 800" className="w-full">
          <LazyConstellation />
        </TabletFrame>
      </div>

      <Reveal
        delay={360}
        className="absolute -top-6 right-4 flex gap-2 md:-top-8 md:right-8"
      >
        <Keycap>[</Keycap>
        <Keycap>[</Keycap>
      </Reveal>
    </div>
  );
}
