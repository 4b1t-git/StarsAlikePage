import Image from "next/image";
import type { CSSProperties } from "react";
import { Sparkle } from "@phosphor-icons/react/dist/ssr";
import { asset } from "@/lib/assets";
import Container from "@/components/ui/Container";
import PlayStoreButton from "@/components/ui/PlayStoreButton";
import ProofLine from "@/components/ui/ProofLine";
import { PhoneFrame, TabletFrame } from "@/components/ui/DeviceFrame";

/*
 * Hero (S6 item 1). Server rendered and finished without client JavaScript:
 * the entrance is pure CSS and both device images are real app captures
 * (Inicio, with the app's default Turquesa accent). The tablet capture is the
 * LCP candidate: 150 KB, intrinsic size, high fetch priority.
 *
 * Composition: below `lg` the phone overlaps the tablet's lower right corner;
 * from `lg` it stands beside the headline and drops over the tablet's top
 * right, so the product reads as layered depth rather than a flat screenshot.
 */

const TABLET_SRC = asset("/mockups/tablet-inicio-hero.webp");
const PHONE_SRC = asset("/mockups/phone-inicio-hero.webp");

export default function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-titulo"
      className="relative overflow-x-clip pt-24 pb-20 md:pb-24"
    >
      <HeroStarfield />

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

        <div className="pointer-events-none relative mt-16 pb-[36%] select-none md:mt-20 md:pb-[20%] lg:static lg:pb-0">
          <TabletFrame
            aspect="1920 / 1088"
            className="w-[92%] animate-hero-rise-slow [--rise-delay:240ms] md:w-[88%] lg:w-[86%]"
          >
            <Image
              src={TABLET_SRC}
              alt="Inicio de Stars Alike en una tablet: tus últimos cuadernos con sus portadas, la página que estabas escribiendo y el modo enfoque."
              width={1920}
              height={1088}
              sizes="(min-width: 1280px) 1046px, 90vw"
              loading="eager"
              fetchPriority="high"
              className="block h-auto w-full"
            />
          </TabletFrame>

          <PhoneFrame
            aspect="600 / 1168"
            className="absolute top-[28%] right-0 z-10 w-[34%] animate-hero-rise-slow [--rise-delay:400ms] md:top-[27%] md:w-[28%] lg:top-24 lg:right-8 lg:w-[21%]"
          >
            <Image
              src={PHONE_SRC}
              alt="Inicio de Stars Alike en un teléfono, con tus cuadernos recientes y la página en curso."
              width={600}
              height={1168}
              sizes="(min-width: 1024px) 270px, 30vw"
              loading="eager"
              className="block h-auto w-full"
            />
          </PhoneFrame>
        </div>
      </Container>
    </section>
  );
}

/* A sparse, static starfield behind the hero copy: imagery, not a backdrop.
   Deterministic so server and client markup match; a few stars twinkle. */
type Star = { x: number; y: number; r: number; o: number; twinkle: number | null };

function seeded(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STARS: Star[] = (() => {
  const random = seeded(20260214);
  return Array.from({ length: 72 }, (_, index) => {
    const bright = random() > 0.86;
    return {
      x: Math.round(random() * 10000) / 100,
      y: Math.round(Math.pow(random(), 1.35) * 7000) / 100,
      r: bright ? 1.1 : 0.5 + Math.round(random() * 40) / 100,
      o: bright ? 0.7 : 0.18 + Math.round(random() * 30) / 100,
      twinkle: index % 6 === 0 ? Math.round(random() * 5000) : null,
    };
  });
})();

function HeroStarfield() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-[min(100%,56rem)] w-full text-fg"
    >
      {STARS.map((star, index) => (
        <circle
          key={index}
          cx={`${star.x}%`}
          cy={`${star.y}%`}
          r={star.r}
          fill="currentColor"
          opacity={star.o}
          className={star.twinkle === null ? undefined : "animate-star-twinkle"}
          style={
            star.twinkle === null
              ? undefined
              : ({
                  "--star-opacity": star.o,
                  animationDelay: `${star.twinkle}ms`,
                } as CSSProperties)
          }
        />
      ))}
    </svg>
  );
}
