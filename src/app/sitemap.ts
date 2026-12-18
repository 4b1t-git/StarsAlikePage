import type { MetadataRoute } from "next";
import { PRIVACY_UPDATED } from "@/lib/privacy";
import { HOME_UPDATED, SITE_URL } from "@/lib/site";

// Rendered once at build time; required by `output: "export"`.
export const dynamic = "force-static";

/** Dates say when the content changed, never when the site was built: a date
 * that moves on every deploy teaches search engines to ignore it. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, lastModified: HOME_UPDATED },
    { url: `${SITE_URL}/privacidad/`, lastModified: PRIVACY_UPDATED.iso },
  ];
}
