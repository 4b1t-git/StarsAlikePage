import Image from "next/image";
import { asset } from "@/lib/assets";
import Reveal from "@/components/ui/Reveal";
import { PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";
import NavRail from "@/components/NavRail";
import Keycap from "./Keycap";
import LazyConstellation from "./LazyConstellation";

/*
 * Constellation scene (Benefits row 2, "Cada página se vuelve una estrella").
 *
 * From `md`: the app's `Tu constelación` screen on a small tablet (960 × 600
 * dp), coded (ConstellationMockup) and loaded near the viewport, with the rail
 * on Constelación. At that size its 11 dp names stay readable.
 *
 * Below `md` a whole tablet would shrink the names to specks, so the phone
 * takes its place: the app's own capture of the same constellation, from the
 * status bar down to the last star, cut by the scene's lower edge.
 *
 * Two `[` key caps name the link shortcut from the copy. They sit on the
 * lower right edge, where the graph leaves sky, clear of the header, the
 * search and the legend.
 */

const PHONE_SRC = asset("/mockups/phone-constelacion.webp");

export default function ConstellationScene() {
  return (
    <div className="relative">
      <div
        role="img"
        aria-label="Tu constelación en Stars Alike: catorce cuadernos y sus páginas como estrellas de cuatro puntas, con etiquetas doradas y enlaces entre páginas."
      >
        <div className="hidden md:block">
          <TabletFrame aspect="960 / 600" className="w-full">
            <LazyConstellation />
            <NavRail activeIndex={2} width={960} height={600} />
          </TabletFrame>
        </div>

        <div className="aspect-[358/560] overflow-hidden [mask-image:linear-gradient(to_bottom,black_86%,transparent)] md:hidden">
          <PhoneFrame aspect="1080 / 2424" className="mx-auto w-[88%]">
            <Image
              src={PHONE_SRC}
              alt=""
              width={720}
              height={1267}
              sizes="88vw"
              loading="lazy"
              className="block h-auto w-full"
            />
          </PhoneFrame>
        </div>
      </div>

      <Reveal delay={360} className="absolute right-2 -bottom-2 flex gap-2 md:right-6 md:-bottom-7">
        <Keycap>[</Keycap>
        <Keycap>[</Keycap>
      </Reveal>
    </div>
  );
}
