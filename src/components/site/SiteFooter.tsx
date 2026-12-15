import Link from "next/link";
import { asset } from "@/lib/assets";
import { BrandLogo } from "@/components/ui/BrandMark";
import Container from "@/components/ui/Container";

const SUPPORT_EMAIL = "starsalike.soporte@gmail.com";

/**
 * SiteFooter (S6 item 10): brand, the legally required privacy link, support
 * by email and the copyright. Deliberately not a link farm, and no terms link
 * because no terms document exists.
 */
export default function SiteFooter() {
  const linkClass =
    "rounded-full py-2 text-sm font-medium text-fg-secondary transition-colors duration-300 ease-fluid hover:text-fg";

  return (
    <footer className="pt-16 pb-12">
      <Container>
        <div aria-hidden="true" className="h-px w-full bg-line" />
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <a
            href={asset("/#inicio")}
            aria-label="Stars Alike, volver al inicio"
            className="flex w-max rounded-full transition-opacity duration-300 ease-fluid hover:opacity-80"
          >
            <BrandLogo />
          </a>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
            <nav aria-label="Legal y contacto">
              <ul className="flex items-center gap-6">
                <li>
                  <Link href="/privacidad" className={linkClass}>
                    Privacidad
                  </Link>
                </li>
                <li>
                  <a href={`mailto:${SUPPORT_EMAIL}`} className={linkClass}>
                    Soporte
                  </a>
                </li>
              </ul>
            </nav>
            <p className="text-sm text-fg-tertiary">© 2026 Stars Alike</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
