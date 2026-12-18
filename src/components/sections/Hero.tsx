import Image from "next/image";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";
import { asset } from "@/lib/assets";
import Container from "@/components/ui/Container";
import PlayStoreButton from "@/components/ui/PlayStoreButton";
import ProofLine from "@/components/ui/ProofLine";
import ShootingStars from "@/components/ui/ShootingStars";
import Starfield from "@/components/ui/Starfield";
import { PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";
import HeroLive from "./hero/HeroLive";

/*
 * Hero (S6 item 1, S10.1). Server rendered and finished without client
 * JavaScript: the entrance is pure CSS and both device images are real app
 * captures of the demo account. With JavaScript the coded screens fade in
 * over the captures once the page is idle and the devices come alive
 * (hero/HeroLive), and the app's occasional meteors cross the sky
 * (ui/ShootingStars). The tablet shows the open notebook `Kioto en
 * otoño` (its cover photo and its pages); the phone shows Inicio (`Buenos
 * días, Alex`). The tablet capture is the LCP candidate: 180 KB, intrinsic
 * size, high fetch priority.
 *
 * Composition. From `lg` the phone stands beside the headline, whole within
 * the first screen at 1440 x 900, and drops over the top right of the tablet,
 * which rises from below with the photo of Kyoto already in view. Below `lg`
 * the tablet follows the copy and the phone overlaps it on the right; on
 * phones the tablet runs off the right edge, so the photo stays clear on the
 * left and the phone leads at a readable size.
 */

const TABLET_SRC = asset("/mockups/tablet-cuaderno.webp");
const PHONE_SRC = asset("/mockups/phone-inicio.webp");

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative overflow-x-clip pt-24 pb-8 md:pb-24"
    >
      {/* A sparse sky behind the copy: imagery, not a backdrop. It gathers
          near the top and is gone before the devices. */}
      <Starfield
        seed={20260214}
        count={72}
        gather="top"
        className="absolute inset-x-0 top-0 h-[min(100%,56rem)]"
      />
      {/* The app's occasional meteors, crossing the whole section behind the
          copy and the devices. */}
      <ShootingStars className="absolute inset-0 size-full" />

      <Container className="relative">
        <div className="relative z-10 mt-8 max-w-hero md:mt-16 lg:mt-20">
          <p className="flex animate-hero-rise items-center gap-2 text-sm font-medium text-fg-secondary">
            <Sparkle aria-hidden="true" className="size-4 text-accent" />
            App de notas para Android
          </p>

          <h1
            id="inicio-titulo"
            className="mt-6 animate-hero-rise pb-1 text-4xl font-semibold tracking-tight text-hero-gradient [--rise-delay:80ms] sm:text-5xl"
          >
            <span className="block">El cuaderno que vas a querer</span>
            <span className="block">abrir cada día.</span>
          </h1>

          <p className="mt-6 animate-hero-rise text-lg text-fg-secondary [--rise-delay:160ms]">
            Stars Alike es una app de notas para Android. Escribe en páginas
            limpias, enlaza tus ideas y míralas crecer como una constelación.
          </p>

          <div className="mt-10 animate-hero-rise [--rise-delay:240ms]">
            <PlayStoreButton />
          </div>

          <ProofLine className="mt-6 animate-hero-rise [--rise-delay:320ms]" />
        </div>

        {/* On a phone the hero shows the app on a phone: one device, centred,
            running off the bottom of the section. From `md` the tablet joins
            it. */}
        <div className="pointer-events-none relative mt-12 select-none max-md:h-96 max-md:overflow-hidden max-md:[mask-image:linear-gradient(to_bottom,black_72%,transparent)] md:mt-20 md:pb-[21%] lg:static lg:mt-12 lg:pb-0">
          <TabletFrame
            aspect="1920 / 1200"
            className="max-w-none animate-hero-rise-slow [--rise-delay:240ms] max-md:hidden md:w-[86%] lg:w-[84%]"
          >
            <Image
              src={TABLET_SRC}
              alt="El cuaderno Kioto en otoño abierto en una tablet: su foto de portada, con un templo dorado entre arces rojos, y sus tres páginas, entre ellas Lo que aprendí caminando."
              width={1920}
              height={1200}
              sizes="(min-width: 1280px) 1052px, (min-width: 768px) 86vw, 128vw"
              loading="eager"
                            className="block h-auto w-full"
            />
            <HeroLive device="tablet" />
          </TabletFrame>

          <PhoneFrame
            aspect="1080 / 2424"
            depth="front"
            className="z-10 animate-hero-rise-slow [--rise-delay:400ms] max-md:mx-auto max-md:w-[68%] md:absolute md:top-16 md:right-0 md:w-[30%] lg:top-6 lg:w-[23%]"
          >
            <Image
              src={PHONE_SRC}
              alt="Inicio de Stars Alike en un teléfono: Buenos días, Alex, las cifras de la cuenta, los últimos cuadernos y la página para seguir escribiendo."
              width={720}
              height={1616}
              sizes="(min-width: 1024px) 288px, (min-width: 768px) 30vw, 68vw"
              loading="eager"
              className="block h-auto w-full"
            />
            <HeroLive device="phone" />
          </PhoneFrame>
        </div>
      </Container>
    </section>
  );
}
