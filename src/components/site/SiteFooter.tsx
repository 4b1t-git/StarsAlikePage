import Link from "next/link";
import { asset } from "@/lib/assets";
import { FOOTER_ID, SUPPORT_MAILTO } from "@/lib/site";
import { BrandLogo } from "@/components/ui/BrandMark";
import Container from "@/components/ui/Container";
import { cx } from "@/components/ui/cx";

/**
 * SiteFooter (S6 item 10): brand, the legally required privacy link, support
 * by email and the copyright. Deliberately not a link farm, and no terms link
 * because no terms document exists. Pass `current="privacidad"` on the policy
 * page so its own link reads as the current one.
 */
export default function SiteFooter({ current }: { current?: "privacidad" }) {
  const linkClass =
    "inline-flex min-h-11 items-center rounded-full text-sm font-medium transition-colors duration-300 ease-fluid hover:text-fg";
  const onPrivacy = current === "privacidad";

  return (
    <footer id={FOOTER_ID} className="pt-8 pb-12">
      <Container>
        <div aria-hidden="true" className="h-px w-full bg-line" />
        <div className="mt-12 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <a
            href={asset("/#inicio")}
            aria-label="Stars Alike, volver al inicio"
            className="flex min-h-11 w-max items-center rounded-full transition-opacity duration-300 ease-fluid hover:opacity-80"
          >
            <BrandLogo />
          </a>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-12">
            <nav aria-label="Legal y contacto">
              <ul className="flex items-center gap-6">
                <li>
                  <Link
                    href="/privacidad"
                    aria-current={onPrivacy ? "page" : undefined}
                    className={cx(linkClass, onPrivacy ? "text-fg" : "text-fg-secondary")}
                  >
                    Privacidad
                  </Link>
                </li>
                <li>
                  <a href={SUPPORT_MAILTO} className={cx(linkClass, "text-fg-secondary")}>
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
