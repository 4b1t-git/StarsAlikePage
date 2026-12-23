import { PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";
import NavRail from "@/components/NavRail";
import { PHONE_H, PHONE_W } from "@/components/mockups/canvas";
import LazyConstellation from "./LazyConstellation";
import StorySteps from "./StorySteps";

/*
 * Constellation scene (Benefits row 2, "Cada página se vuelve una estrella").
 * The app's `Tu constelación` screen, coded and loaded near the viewport,
 * zoomed in on three notebooks so the idea reads at a glance: each notebook
 * with its pages around it, the tags they share and the links between pages.
 * It is alive: the sky twinkles, the stars breathe, the links shimmer, and it
 * tells one page's story step by step (constellationStory): the page is
 * written, it mentions another one, it is saved, and it rises as a star tied
 * to its notebook, its tags and the page it mentions. The steps are named
 * under the device.
 *
 * From `md` a tablet held sideways (960 × 600 dp) with the rail on
 * Constelación. Below `md` a whole phone (411 × 923 dp) with the same three
 * notebooks laid out upright.
 */

export default function ConstellationScene() {
  return (
    <>
      <div
        role="img"
        aria-label="Tu constelación en Stars Alike, de cerca: tres cuadernos con sus páginas alrededor como estrellas de cuatro puntas, dos etiquetas que las unen y enlaces entre páginas. Una página nueva aparece y se enlaza con las demás."
      >
        <div className="hidden md:block">
          <TabletFrame aspect="960 / 600" className="w-full">
            <LazyConstellation />
            <NavRail activeIndex={2} width={960} height={600} />
          </TabletFrame>
        </div>

        <PhoneFrame
          aspect={`${PHONE_W} / ${PHONE_H}`}
          depth="base"
          className="mx-auto w-[82%] max-w-80 md:hidden"
        >
          <LazyConstellation device="phone" />
        </PhoneFrame>
      </div>
      <StorySteps />
    </>
  );
}
