import JsonLd from "@/components/site/JsonLd";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Hero from "@/components/sections/Hero";
import Tagline from "@/components/sections/Tagline";
import Benefits from "@/components/sections/Benefits";
import HowItWorks from "@/components/sections/HowItWorks";
import Showcase from "@/components/sections/Showcase";
import Plans from "@/components/sections/Plans";
import Trust from "@/components/sections/Trust";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import { pageMetadata } from "@/lib/metadata";
import { SITE_DESCRIPTION, SITE_TITLE } from "@/lib/site";
import { FAQ_PAGE, MOBILE_APPLICATION } from "@/lib/structuredData";

export const metadata = pageMetadata({
  title: SITE_TITLE,
  absoluteTitle: true,
  description: SITE_DESCRIPTION,
  path: "/",
});

/* Section order and ids follow S6. Navigation links target #funciones,
   #como-funciona, #premium and #preguntas; the skip link targets #contenido. */
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <Tagline />
        <Benefits />
        <HowItWorks />
        <Showcase />
        <Plans />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <JsonLd data={MOBILE_APPLICATION} />
      <JsonLd data={FAQ_PAGE} />
    </>
  );
}
