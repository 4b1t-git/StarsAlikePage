import type { Metadata } from "next";
import { SHARE_IMAGE, SITE_NAME } from "./site";

/**
 * pageMetadata: the search and sharing tags of one indexable page, with its
 * own canonical address. Next merges metadata one level deep (a page that sets
 * `openGraph` replaces the whole object of its layout), so every page builds
 * the full set here instead of inheriting half of another page's tags.
 *
 *   export const metadata = pageMetadata({ title, description, path: "/privacidad/" });
 *
 * `title` goes through the layout's "… · Stars Alike" template; pass
 * `absoluteTitle` on the home page, whose title already names the app.
 * The share image is named here too: a page that sets `openGraph` loses the
 * one it would inherit from src/app/opengraph-image.png.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  /** Path with its trailing slash, as the static export serves it. */
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "es_ES",
      url: path,
      title,
      description,
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
    robots: { index: true, follow: true },
  };
}
