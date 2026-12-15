import Image from "next/image";
import { CloudCheck } from "@phosphor-icons/react/dist/ssr";
import { asset } from "@/lib/assets";
import Reveal from "@/components/ui/Reveal";
import { PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";

/*
 * Devices scene (Benefits row 4, "Del teléfono a tu tablet"). The same two
 * real captures as the hero, composed the other way round so it does not read
 * as a repeat: here the phone leads, larger and on the left, and the tablet
 * sits behind it to the right. Both show the same notebook and the same
 * "tareas" page waiting under "Continuar escribiendo". A small sync mark sits
 * where the two devices meet.
 *
 * Geometry (percent of the scene, which keeps a 16:10 box): tablet 80% wide
 * from the right edge, 6% from the top; phone 30% wide, 4% from the left,
 * standing on the bottom edge.
 */

const TABLET_SRC = asset("/mockups/tablet-inicio-hero.webp");
const PHONE_SRC = asset("/mockups/phone-inicio-hero.webp");

export default function DevicesScene() {
  return (
    <div className="relative aspect-16/10">
      <TabletFrame aspect="1920 / 1088" className="absolute top-[6%] right-0 w-[80%]">
        <Image
          src={TABLET_SRC}
          alt="Inicio de Stars Alike en una tablet, con los mismos cuadernos y la misma página en curso que en el teléfono."
          width={1920}
          height={1088}
          sizes="(min-width: 1280px) 632px, (min-width: 1024px) 50vw, 74vw"
          className="block h-auto w-full"
        />
      </TabletFrame>

      <PhoneFrame aspect="600 / 1168" className="absolute bottom-0 left-[4%] z-10 w-[30%]">
        <Image
          src={PHONE_SRC}
          alt="Inicio de Stars Alike en un teléfono, con la página tareas lista para seguir escribiendo."
          width={600}
          height={1168}
          sizes="(min-width: 1280px) 240px, (min-width: 1024px) 19vw, 28vw"
          className="block h-auto w-full"
        />
      </PhoneFrame>

      <Reveal delay={360} className="absolute top-[2%] left-[31%] z-20">
        <span className="flex size-10 items-center justify-center rounded-full bg-surface-2 ring-1 ring-white/10 shadow-island inset-shadow-glass md:size-14">
          <CloudCheck aria-hidden="true" className="size-5 text-accent md:size-6" />
        </span>
      </Reveal>
    </div>
  );
}
