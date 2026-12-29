import { FAQ } from "./faq";
import { plainText } from "./richText";
import { FEATURES } from "./features";
import { asset } from "./assets";
import { PLAY_STORE_URL, SHARE_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, SITE_URL } from "./site";

/**
 * Structured data of the home page (S9), as schema.org JSON-LD. It only states
 * facts the page already shows: no rating, no review and no price beyond the
 * free download. The questions come from the list the visitor reads, the
 * features from the ones the page tells, and the screenshots are the page's
 * own renders of the app. No version number: it would go stale with every
 * release of the app.
 */

const absolute = (path: string) => `${SITE_URL}${asset(path)}`;

export const WEB_SITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: SITE_TITLE,
  url: `${SITE_URL}/`,
  description: SITE_DESCRIPTION,
  inLanguage: "es",
};

export const MOBILE_APPLICATION = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  "@id": `${SITE_URL}/#app`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: `${SITE_URL}/`,
  installUrl: PLAY_STORE_URL,
  applicationCategory: "ProductivityApplication",
  operatingSystem: "Android 8.0 o superior",
  inLanguage: ["es", "en"],
  isAccessibleForFree: true,
  featureList: FEATURES.map(({ title }) => title),
  image: absolute(SHARE_IMAGE.url),
  screenshot: [
    {
      "@type": "ImageObject",
      url: absolute("/mockups/showcase-phone-poster.webp"),
      caption: "Inicio de Stars Alike en un teléfono",
    },
    {
      "@type": "ImageObject",
      url: absolute("/mockups/showcase-tablet-poster.webp"),
      caption: "Inicio de Stars Alike en una tablet",
    },
  ],
  offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
};

export const FAQ_PAGE = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  inLanguage: "es",
  mainEntity: FAQ.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: plainText(answer) },
  })),
};
