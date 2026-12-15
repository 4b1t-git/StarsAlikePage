import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import BookConstellation from "@/components/ui/BookConstellation";
import Container from "@/components/ui/Container";
import Starfield from "@/components/ui/Starfield";
import TextLink from "@/components/ui/TextLink";
import { asset } from "@/lib/assets";
import { SUPPORT_MAILTO } from "@/lib/site";

/* Next adds `noindex` to this page on its own, and it has no canonical. */
export const metadata: Metadata = {
  title: "Página no encontrada",
};

/**
 * Not found page (S9), exported as `404.html`, which GitHub Pages serves for
 * any unknown address. The picture says it first: the book is open, and the
 * star that should rise from it is missing. Then the way back, in one step.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main
        id="contenido"
        tabIndex={-1}
        className="relative flex flex-1 items-center pt-24 pb-12 focus:outline-none md:pt-24"
      >
        <Starfield seed={404} className="absolute inset-0" />
        <Container className="relative">
          <div className="flex flex-col gap-12 lg:flex-row-reverse lg:items-center lg:justify-between lg:gap-16">
            <BookConstellation missing={1} className="w-48 md:w-60 lg:w-80 xl:w-96" />

            {/* The page's own black keeps the sky out of the words. */}
            <div className="max-w-prose bg-canvas">
              <p className="text-sm font-medium text-accent">Error 404</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-fg md:text-5xl">
                No encontramos esta página
              </h1>
              <p className="mt-6 text-lg text-fg-secondary">
                Puede que el enlace haya cambiado o que la dirección tenga un error.
              </p>

              <Link
                href="/"
                className="group/back mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-fg px-3 py-2 text-base font-semibold text-canvas transition-[background-color,box-shadow,scale] duration-300 ease-fluid hover:bg-fg/90 hover:shadow-[0_0_0_4px_rgb(64_224_208/0.18)] active:scale-[0.98]"
              >
                <ArrowLeft
                  aria-hidden="true"
                  className="size-5 transition-transform duration-300 ease-fluid group-hover/back:-translate-x-0.5"
                />
                <span className="pr-2">Volver al inicio</span>
              </Link>

              <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <TextLink href={asset("/#preguntas")} plain>
                  Preguntas frecuentes
                </TextLink>
                <TextLink href={SUPPORT_MAILTO}>Soporte</TextLink>
              </p>
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
