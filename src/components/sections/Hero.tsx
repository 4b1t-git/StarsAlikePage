import Image from "next/image";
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
 * (ui/ShootingStars). Both devices show Inicio (`Buenos días, Alex`): the
 * tablet with the last notebooks in a row and the page to keep writing, the
 * phone with the same account in one column. The tablet image is the LCP
 * candidate: 96 KB, the showcase's own poster of the same screen.
 *
 * Composition. From `lg` the phone stands beside the headline, whole within
 * the first screen at 1440 x 900, and drops over the top right of the tablet,
 * which rises from below with the greeting already in view. Below `lg`
 * the tablet follows the copy and the phone overlaps it on the right; on
 * phones only the phone shows.
 */

const TABLET_SRC = asset("/mockups/showcase-tablet-poster.webp");
const PHONE_SRC = asset("/mockups/showcase-phone-poster.webp");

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
          <h1
            id="inicio-titulo"
            className="animate-hero-rise pb-1 text-4xl font-semibold tracking-tight text-hero-gradient [--rise-delay:80ms] sm:text-5xl"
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

          <ProofLine className="mt-6 animate-hero-rise [--proof-start:650ms] [--rise-delay:320ms]" />
        </div>

        {/* On a phone the hero shows the app on a phone: one device, centred,
            running off the bottom of the section. From `md` the tablet joins
            it. */}
        {/* The tablet is hidden below `md`. A lazy image that is not displayed
            is never fetched, so a phone does not pay for it; where it is shown
            the preload below starts it as early as an eager image would. */}
        <link rel="preload" as="image" href={TABLET_SRC} media="(min-width: 48rem)" fetchPriority="high" />
        <div className="pointer-events-none relative mt-12 select-none max-md:h-96 max-md:overflow-hidden max-md:[mask-image:linear-gradient(to_bottom,black_72%,transparent)] md:mt-20 md:pb-[21%] lg:static lg:mt-12 lg:pb-0">
          <TabletFrame
            aspect="1920 / 1200"
            className="max-w-none animate-hero-rise-slow [--rise-delay:240ms] max-md:hidden md:w-[86%] lg:w-[84%]"
          >
            <Image
              src={TABLET_SRC}
              alt="Inicio de Stars Alike en una tablet: Buenos días, Alex, las cifras de la cuenta, los últimos cuadernos en fila y la página para seguir escribiendo."
              width={1600}
              height={1000}
              sizes="(min-width: 1280px) 1052px, (min-width: 768px) 86vw, 128vw"
              loading="lazy"
              fetchPriority="high"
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
