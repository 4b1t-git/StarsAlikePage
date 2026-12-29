import JsonLd from "@/components/site/JsonLd";
import SiteHeader from "@/components/site/SiteHeader";
import OffscreenPause from "@/components/site/OffscreenPause";
import SiteFooter from "@/components/site/SiteFooter";
import Hero from "@/components/sections/Hero";
import Tagline from "@/components/sections/Tagline";
import Benefits from "@/components/sections/Benefits";
import Showcase from "@/components/sections/Showcase";
import Plans from "@/components/sections/Plans";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import { pageMetadata } from "@/lib/metadata";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { FAQ_PAGE, MOBILE_APPLICATION, WEB_SITE } from "@/lib/structuredData";

export const metadata = pageMetadata({
  title: SITE_TITLE,
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: "/",
});

/* A short page (S12): the idea, the four features that carry it, the looks,
   the plans and the questions people ask before installing. Navigation links
   target #funciones, #premium and #preguntas; the skip link targets
   #contenido. */
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Tagline />
        <Benefits />
        <Showcase />
        <Plans />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <OffscreenPause />
      <JsonLd data={WEB_SITE} />
      <JsonLd data={MOBILE_APPLICATION} />
      <JsonLd data={FAQ_PAGE} />
    </>
  );
}
